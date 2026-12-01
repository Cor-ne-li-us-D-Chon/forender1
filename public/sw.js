self.addEventListener('push', (event) => {
  const payload = event.data.json();
  const task = payload.task || {};
  const notificationOptions = {
    body: task.title ? `It's time for: ${task.title}` : 'A task reminder is due.',
    data: { url: payload.url || '/tasks', task },
    tag: `task-reminder-${task.id || 'general'}`,
  };

  event.waitUntil((async () => {
    const clients = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    const visibleClient = clients.find((client) => client.visibilityState === 'visible');
    if (visibleClient) {
      visibleClient.postMessage({ type: 'TASK_REMINDER', task });
      return;
    }
    await self.registration.showNotification('TaskFlow reminder', notificationOptions);
  })());
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  event.waitUntil((async () => {
    const destination = new URL(event.notification.data?.url || '/tasks', self.location.origin);
    if (destination.origin !== self.location.origin) return;
    const clients = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    const client = clients[0];
    if (client) {
      await client.navigate(destination.href);
      await client.focus();
      return;
    }
    await self.clients.openWindow(destination.href);
  })());
});
