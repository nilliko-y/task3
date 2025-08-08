function pushInfoJsonpCallBack(data) {
  console.log(data)
  document.querySelector('.content ul').innerHTML = data.map(e => `
    <li><a href="${e.link}" class="title">${e.title}</a><i class="pubDate">${e.pubDate.substring(5)}</i></li>
    `).join('')
}