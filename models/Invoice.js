import mongoose from 'mongoose';

const InvoiceSchema = new mongoose.Schema({
  studentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Student',
    required: [true, 'Student ID is required'],
  },
  invoiceNumber: {
    type: String,
    required: [true, 'Invoice number is required'],
    unique: true,
    index: true,
  },
  month: {
    type: String,
    required: [true, 'Billing month is required'],
  },
  lineItems: [
    {
      description: {
        type: String,
        required: true,
      },
      amount: {
        type: Number,
        required: true,
        min: 0,
      }
    }
  ],
  scholarshipOrDiscount: {
    type: Number,
    default: 0,
    min: 0,
  },
  totalAmount: {
    type: Number,
    required: [true, 'Total amount is required'],
    min: 0,
  },
  status: {
    type: String,
    enum: ['Paid', 'Unpaid', 'Pending'],
    default: 'Unpaid',
  },
  transactionId: {
    type: String,
  },
  paymentMethod: {
    type: String,
    enum: ['bKash', 'Nagad', 'Bank', 'Cash', 'Other'],
    default: 'Other',
  },
  receiptUrl: {
    type: String,
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
  },
  updatedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
  }
}, {
  timestamps: true,
});

// In development, ensure we are using the latest schema
if (process.env.NODE_ENV === 'development') {
  delete mongoose.models.Invoice;
}

export default mongoose.models.Invoice || mongoose.model('Invoice', InvoiceSchema);
