function createCard(title,cName,views,monthsOld,duration,thumbnail){
    const container = document.querySelector(".container");r
    // Create main card wrapper
    const card = document.createElement('div');
    card.className = 'card';
    // Thumbnail section 
    const thumbnailDiv = document.createElement('div')
    thumbnailDiv.className = 'thumbnail'
    
    const img = document.createElement('img')
    img.src = thumbnail;
    img.alt = title;

    const time = document.createElement('span')
    time.className = 'duration'
    time.innerText = duration;

    thumbnailDiv.appendChild(img)
    thumbnailDiv.appendChild(time)

    const info = document.createElement('div')
    info.className = 'info'

    const heading = document.createElement('h3')
    heading.innerText = title;

    const para = document.createElement('p')
    para.innerText = `${cName} • ${views/1000}K views • ${monthsOld} months old`;

    info.appendChild(heading)
    info.appendChild(para)

    card.appendChild(thumbnailDiv)
    card.appendChild(info)

    container.appendChild(card)

    createCard(
        "Intro to Web Dev | Sigma Web Dev video #2",
        "CodeWithHarry",
        627000,
        6,
        "23:10",
        "https://i.ytimg.com/vi/BGeDBfCIqas/hqdefault.jpg"
    )
}
console.log(typeof document)
console.log(typeof window)