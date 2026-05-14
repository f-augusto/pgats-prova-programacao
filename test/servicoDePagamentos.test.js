import ServicoDePagamento from '../src/servicoDePagamento.js';
import assert from 'node:assert';

describe('Testes da Classe de Serviço de Pagamento', function () {
    it('Deve retornar o último pagamento adicionado', function () {

        const servico = new ServicoDePagamento();

        servico.pagar('0000-0000-0000', 'Primeira', 100.00);
        servico.pagar('0001-0002-0003', 'Última', 50.00);
        const ultimoPagamento = servico.consultarUltimoPagamento();

        assert.equal(ultimoPagamento.codigoBarras, '0001-0002-0003');
        assert.equal(ultimoPagamento.empresa, 'Última');
        assert.equal(ultimoPagamento.valor, 50.00);
    })

    it('Deve categorizar como "cara" um pagamento acima de 100 reais', function () {
        const servico = new ServicoDePagamento();

        servico.pagar('0001-0002-0003', 'Última', 100.01);
        const ultimoPagamento = servico.consultarUltimoPagamento();

        assert.equal(ultimoPagamento.categoria, 'cara');
    })

    it('Deve categorizar como "padrão" um pagamento igual a 100 reais', function () {
        const servico = new ServicoDePagamento();

        servico.pagar('0001-0002-0003', 'Última', 100.00);
        const ultimoPagamento = servico.consultarUltimoPagamento();

        assert.equal(ultimoPagamento.categoria, 'padrão');
    })

    it('Deve categorizar como "padrão" um pagamento menor que 100 reais', function () {
        const servico = new ServicoDePagamento();

        servico.pagar('0001-0002-0003', 'Última', 99.99);
        const ultimoPagamento = servico.consultarUltimoPagamento();

        assert.equal(ultimoPagamento.categoria, 'padrão');
    })
  });