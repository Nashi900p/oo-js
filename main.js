class Produto {
  constructor(nome, preco) {
    this.nome = nome;
    this.preco = preco;
  }

  descricaoBase() {
    return `Nome: ${this.nome}\nPreço: R$ ${this.preco.toFixed(2)}`;
  }

  detalhes() {
    return this.descricaoBase();
  }
}

class ProdutoFisico extends Produto {
  constructor(nome, preco, peso, estoque) {
    super(nome, preco);
    this.peso = peso;
    this.estoque = estoque;
  }

  detalhes() {
    return `PRODUTO FÍSICO\n${super.descricaoBase()}\nPeso: ${this.peso} g\nEstoque: ${this.estoque} unidades\n---`;
  }
}

class ProdutoDigital extends Produto {
  constructor(nome, preco, tamanhoMB, chaveAtivacao) {
    super(nome, preco);
    this.tamanhoMB = tamanhoMB;
    this.chaveAtivacao = chaveAtivacao;
  }

  detalhes() {
    return `PRODUTO DIGITAL\n${super.descricaoBase()}\nTamanho: ${this.tamanhoMB} MB\nChave: ${this.chaveAtivacao}\n---`;
  }
}

const p1 = new ProdutoFisico("Action Figure", 249.9, 350, 12);
const p2 = new ProdutoDigital("Jogo Digital", 79.9, 35000, "GOTY-8821-ABX1");
const p3 = new ProdutoFisico("Livro", 59.9, 500, 7);

function mostrar(produto) {
  console.log(produto.detalhes());
}

mostrar(p1);
mostrar(p2);
mostrar(p3);
