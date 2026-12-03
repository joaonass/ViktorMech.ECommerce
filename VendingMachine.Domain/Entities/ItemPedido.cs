
using VendingMachine.Domain.ValueObjects;

namespace VendingMachine.Domain.Entities
{
    public class ItemPedido
    {
        public int Id { get; private set; }

        public Produto Produto { get; private set; }

        public NomeDoProduto NomeProduto { get; private set; }

        public Preco PrecoUnitario { get; private set; }

        public Quantidade Quantidade { get; private set; }

        public Preco Subtotal { get; private set; }

        private ItemPedido() { }

        private ItemPedido(
            Produto produto,
            Quantidade quantidade)
        {
            ArgumentNullException.ThrowIfNull(produto);
            ArgumentNullException.ThrowIfNull(quantidade);

            Produto = produto;
            NomeProduto = produto.NomeDoProduto;
            PrecoUnitario = produto.Preco;
            Quantidade = quantidade;

            Subtotal = CalcularSubtotal();
        }

        private Preco CalcularSubtotal()
        {
            return new Preco(
                PrecoUnitario.Valor * Quantidade.Valor
            );
        }
    }
}
