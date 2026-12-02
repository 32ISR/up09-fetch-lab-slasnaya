const BASE_URL="https://strapi.kitek-pg.ru"
const API_URL=`${BASE_URL}/api/car-sas?populate=*`
const API_TOKEN='15567fb2a4458e8c25d3461bcb6ec59b89ce7999d255b8334f2bf0f26e63ec8e00f4492764de908e1fbc3e06e64c7642870835bbe4902820a5bd8ea45ffcf53111a570cca117b9f41ee9bea26fcef6224bdcc15b40a959995cd35e997c364cb413bd90369c730ed8b3912c1c369af39cb34bb139db82119d65cb66a4c1bd8818'

const statusEL = document.querySelector("#status")
const cardsEL = document.querySelector("#cards")

function createCard(item){
    return `
    <article class="card">
                    <img
                        class="card__image"
                        src="https://via.placeholder.com/300x200"
                        alt="Название" />
                    <div class="card__body">
                        <h2 class="card__title">${item.maker}</h2>
                        <p class="card__text">${item.model}</p>
                        <div class="card__footer">
                            <span class="card__typeBody">Тип кузова: ${item.bodyType}</span>
                            <span class="badge badge--yes">В наличии</span>
                        </div>
                    </div>
                </article>
    `
}

async function loadCar() {
        try {
            statusEL.textContent = 'Загрузка...'
            const res = await fetch(API_URL, {
        headers: {
            Authorization: `Bearer ${API_TOKEN}`
            },
        })

        if (!res.ok) {
            throw new Error(`Ошибка запроса: ${res.status}`)
        }

    const data = await res.json()
    console.log(data)

    cardsEL.innerHTML = data.data.map(createCard).join('')
    statusEL.textContent = ""
} catch (error) {
    console.error(error)
    statusEL.textContent = `Не удалось загрузить данные: ${error.message}`
    statusEL.classList.add('status--error')
    }      
}

loadCar()