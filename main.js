const btn = document.getElementById('cta')
const statusEl = document.getElementById('status')

console.log('App ready ✅')

btn.addEventListener('click', () => {
  const time = new Date().toLocaleTimeString('id-ID')
  statusEl.textContent = `Tombol diklik pada ${time}`
})
