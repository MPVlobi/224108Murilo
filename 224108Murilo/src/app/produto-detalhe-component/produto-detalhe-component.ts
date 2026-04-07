import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-produto-detalhe-component',
  standalone: false,
  templateUrl: './produto-detalhe-component.html',
  styleUrls: ['./produto-detalhe-component.css']
})
export class ProdutoDetalheComponent {

  produto: any;

  produtos = [
    { id: 1, nome: 'Notebook', preco: 3500, descricao: 'Notebook potente', emEstoque: true },
    { id: 2, nome: 'Mouse', preco: 100, descricao: 'Mouse sem fio', emEstoque: false },
    { id: 3, nome: 'Teclado', preco: 200, descricao: 'Teclado mecânico', emEstoque: true }
  ];

  constructor(private route: ActivatedRoute) {}

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.produto = this.produtos.find(p => p.id === id);
  }

}