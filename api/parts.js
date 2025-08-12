const url = 'https://auto-parts-catalog.p.rapidapi.com/articles/article-number-details/lang-id/4/country-filter-id/62/article-no/002-001-000001R';
const options = {
	method: 'GET',
	headers: {
		'x-rapidapi-key': '0afbc97767msh60faf305f8d5db9p19d437jsn9468d76c1f82',
		'x-rapidapi-host': 'auto-parts-catalog.p.rapidapi.com'
	}
};

export const apiData = async ()=>{
	try {
		const response = await fetch(url, options);
		const result = await response.text();
		console.log(result);
	}catch (error) {
		console.error(error);
	}
}
