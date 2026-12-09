// Обратный отсчёт до Нового года для плашки <span class="count" id="ny-count"></span> в index.md

function plural(n: number): string {
  const m = n % 10
  const k = n % 100
  if (m === 1 && k !== 11) return "день"
  if (m >= 2 && m <= 4 && (k < 12 || k > 14)) return "дня"
  return "дней"
}

function updateCountdown() {
  const el = document.getElementById("ny-count")
  if (!el) return
  const now = new Date()
  if (now.getMonth() === 0 && now.getDate() <= 7) {
    el.textContent = "🎆 С Новым годом!"
    return
  }
  const target = new Date(now.getFullYear() + 1, 0, 1)
  const days = Math.ceil((target.getTime() - now.getTime()) / 864e5)
  el.textContent = `🎆 До Нового года: ${days} ${plural(days)}`
}

// "nav" срабатывает при первой загрузке и при каждом переходе между страницами
document.addEventListener("nav", updateCountdown)
