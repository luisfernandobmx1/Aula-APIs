// Could be GET or POST/PUT/PATCH/DELETE
/*fetch('https://dummyjson.com/test')
.then(res => res.json())
.then(console.log);*/

/*fetch('https://dummyjson.com/ip')
.then(res => res.json())
.then(console.log);*/


/*const URL = 'https://dummyjson.com/products';

async function chamarAPI() {
    const resp = await fetch(URL);
    if (resp.status === 200) {
        const obj = await resp.json();
        console.log(obj);
    }
}
chamarAPI();*/


/* { status: 'ok', method: 'GET' } */

const URL = 'https://dummyjson.com/products';   

async function chamarAPI() {
    const resp = await fetch(URL);
    if (resp.status === 200) {
        const obj = await resp.json();
        
        // 1. Seleciona o container do HTML
        const container = document.getElementById('lista-produtos');
        
        // 2. Como as informações estão dentro de obj.products, acessamos o array:
        const listaDeProdutos = obj.products;

        // 3. Limpa o container (caso tenha algo antes)
        container.innerHTML = '';

        // 4. Percorre cada produto do array
        listaDeProdutos.forEach(produto => {
            // Cria a estrutura HTML para cada cartão de produto
            const card = `
                <div class="produto-card">
                    <img src="${produto.thumbnail}" alt="${produto.title}">
                    <h3>${produto.title}</h3>
                    <p>${produto.description}</p>
                    <p><strong>Preço:</strong> $${produto.price}</p>
                </div>
            `;
            
            // Adiciona o cartão dentro do container na página
            container.innerHTML += card;
        });
    }
}

chamarAPI();