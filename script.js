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
        <li class="card">
            <h2 class="card-title">${burger.id}. ${burger.name}</h2>
        </li>
    `)).join('');

    burgers.innerHTML = burgerHTMLString;
};

fetchBurgers();
