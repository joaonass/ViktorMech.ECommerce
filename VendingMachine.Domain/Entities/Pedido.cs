
using VendingMachine.Domain.Enum;
using VendingMachine.Domain.ValueObjects;

namespace VendingMachine.Domain.Entities
{
    public class Pedido
    {
        private readonly List<ItemPedido> _itens = new();

        public int Id { get; private set; }

        public Usuario Usuario { get; private set; }

        public DateTime DataCriacao { get; private set; }

        public StatusPedido Status { get; private set; }

        public IReadOnlyCollection<ItemPedido> Itens => _itens.AsReadOnly();

        public Preco Total { get; private set; }

        private Pedido() { }

        private Pedido(Usuario usuario)
        {
            Usuario = usuario;
            DataCriacao = DateTime.UtcNow;
            Status = StatusPedido.Pendente;
        }

        public void AdicionarItem(ItemPedido item)
        {
            ArgumentNullException.ThrowIfNull(item);

            _itens.Add(item);

            AtualizarTotal();
        }

        private void AtualizarTotal()
        {
            decimal total = _itens.Sum(
                item => item.Subtotal.Valor
            );

            Total = new Preco(total);
        }
    }
}
