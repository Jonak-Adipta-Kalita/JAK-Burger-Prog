const burgers = document.getElementById('burgers');
const fetchBurgers = async () => {
    const url = `https://my-burger-api.herokuapp.com/burgers`;
	const res = await fetch(url);
	const data = await res.json();
	const burgeres = data.map((result, index) => ({
		...result,
		id: index + 1
	}));
	displayBurgers(burgeres);
};

const displayBurgers = (burgeres) => {
    const burgerHTMLString = burgeres.map((burger) => (`
        <li class="card" onclick="selectBurger(${burger.id})">
            <h2 class="card-title">${burger.id}. ${burger.name}</h2>
        </li>
    `)).join('');

    burgers.innerHTML = burgerHTMLString;
};

const selectBurger = async (id) => {
	const url = `https://my-burger-api.herokuapp.com/burgers`;
	const res = await fetch(url);
	const burgere = await res.json();
	displayPopup(burgere, id);
};

const displayPopup = (burgere, id) => {
	const ingredientsHTMLString = Array(burgere[id - 1].ingredients).map((ingredient) => ingredient.join(", "));
	
	const htmlString = `
		<div class="popup">
			<button id="closeBtn" onclick="closePopup()">Close</button>
			<div class="card">
				<h2 class="card-title">
					${burgere[id - 1].id + 1}. ${burgere[id - 1].name}
				</h2>
				<p><small>Restaurant: </small>${burgere[id - 1].restaurant}</p>
				<p><small>Description: </small>${burgere[id - 1].description}</p>
				<p><small>Ingredients: </small>${ingredientsHTMLString}</p>
			</div>
		</div>
	`;
	burgers.innerHTML = htmlString + burgers.innerHTML;
};

const closePopup = () => {
	const popup = document.querySelector('.popup');
	popup.parentElement.removeChild(popup);
};

fetchBurgers();
