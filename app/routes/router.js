const express = require("express");
const router = express.Router();

router.get("/", (req, res) => {
    res.render("pages/index", { error: null, quantidade: null, produto: null, valorUnitario: null, valorTotal: null, Compra: null, frete: null });
});

// 1. ABRIMOS A PORTA DA ROTA AQUI
router.post("/calcular", (req, res) => {
    let quantidade = req.body.quantidade;
    let produto = req.body.produto;
    let valorUnitario = req.body.valorUnitario; // Trocamos o ; por .

    // 2. TODOS OS IFS DE ERRO FICAM AQUI DENTRO
    if (produto == "" || produto.length < 3){
         return res.render("pages/index", {
            error: "O nome do produto deve conter no mínimo 3 caracteres",
            produto: produto, // Corrigido de prduto para produto
            quantidade: null, valorUnitario: null, valorTotal: null, Compra: null, frete: null
         });
    }

    if (quantidade == "" || quantidade <= 0){
         return res.render("pages/index", {
            error: "A quantidade deve ser um número maior que zero",
            produto: produto, quantidade: null, valorUnitario: null, valorTotal: null, Compra: null, frete: null
         });
    }

    if (valorUnitario == "" || valorUnitario <= 0){
         return res.render("pages/index", {
            error: "O valor unitário deve ser um número maior que zero",
            produto: produto, quantidade: quantidade, valorUnitario: valorUnitario, valorTotal: null, Compra: null, frete: null
         });
    }

    // 3. AS CONTAS E O ELSE IF DO FRETE FICAM AQUI DENTRO
    let valorTotal = quantidade * valorUnitario;
    let frete = 0; // Criamos a variável antes do if

    if (valorTotal <= 150){
        frete = 30;
    } else if (valorTotal > 150 && valorTotal <= 400){
        frete = 15;
    } else {
        frete = 0;
    }

    let Compra = valorTotal + frete;

    // 4. O RENDER FINAL COM OS RESULTADOS DE VERDADE FICA AQUI DENTRO
    res.render("pages/index",{
        error: null,
        produto: produto,        // Enviando o valor real!
        quantidade: quantidade,  // Enviando o valor real!
        valorUnitario: valorUnitario, // Enviando o valor real!
        valorTotal: valorTotal,  // Enviando o valor real!
        Compra: Compra,          // Enviando o valor real!
        frete: frete,            // Enviando o valor real!
    });

}); // <--- SÓ FECHAMOS A PORTA DA ROTA POST AQUI NO FINAL DO ARQUIVO!

module.exports = router;