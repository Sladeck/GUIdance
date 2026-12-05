import SwiftUI

struct Invoice: Identifiable {
    let id: Int
    let client: String
    let amount: Decimal
    let isOverdue: Bool
}

struct InvoiceListView: View {
    @State private var invoices: [Invoice] = []
    @State private var showDeleted = false

    var body: some View {
        NavigationStack {
            List(invoices) { invoice in
                HStack {
                    Image("client-logo-\(invoice.id)")
                        .resizable()
                        .frame(width: 32, height: 32)
                    VStack(alignment: .leading) {
                        Text(invoice.client)
                            .font(.system(size: 13))
                        Text(invoice.amount, format: .currency(code: "EUR"))
                            .font(.system(size: 11))
                            .foregroundColor(Color(white: 0.6))
                    }
                    Spacer()
                    Circle()
                        .fill(invoice.isOverdue ? Color.red : Color.green)
                        .frame(width: 8, height: 8)
                }
                .onTapGesture { open(invoice) }
            }
            .navigationTitle("Invoices")
            .toolbar {
                Button { newInvoice() } label: { Image(systemName: "plus") }
                    .frame(width: 20, height: 20)
            }
            .overlay(alignment: .bottom) {
                if showDeleted {
                    Text("Invoice deleted")
                        .padding()
                        .onAppear {
                            DispatchQueue.main.asyncAfter(deadline: .now() + 3) { showDeleted = false }
                        }
                }
            }
        }
    }

    func open(_ invoice: Invoice) {}
    func newInvoice() {}
}
