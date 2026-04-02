

const botoesAdicionar = document.querySelectorAll('.adicionar');


const listaPedido = document.getElementById('lista-contratos');


const totalElemento = document.getElementById('total');


let total = 0;


botoesAdicionar.forEach((botao)=> {
    botao.addEventListener("click",() => {


        const produto = botao.parentElement;

        const nome = produto.querySelector("h3").textContent;

        const preco = parseFloat(produto.querySelector('.preco').textContent.replace("R$", "").replace(/\./g, "").replace(",", "."));

        
        const itemPedido = document.createElement('li');
        itemPedido.innerHTML = `
    ${nome} - R$ ${preco.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
    <button class="remover">Remover</button>
`;
const botaoRemover = itemPedido.querySelector('.remover');

botaoRemover.addEventListener("click", () => {
    itemPedido.remove();
    total -= preco;

    totalElemento.textContent = `Total: R$ ${total.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}`;
});
      

        listaPedido.appendChild(itemPedido);

     
        total += preco;

        totalElemento.textContent = `Total: R$ ${total.toFixed(2)}`;
    });
});

const botaoFinalizarPedido = document.getElementById("finalizar-pedido");

botaoFinalizarPedido.addEventListener("click", () => {
    alert("Pedido finalizado " + totalElemento.textContent);
    listaPedido.innerHTML = "";
    total = 0;
    totalElemento.textContent= `Total: R$ ${total.toFixed(2)}`;
})