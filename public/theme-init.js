;(() => {
  try {
    const stored = localStorage.getItem('broadcastchannel-theme')
    document.documentElement.dataset.theme = stored === 'light' || stored === 'dark' ? stored : 'system'
  }
  catch {}
})()
