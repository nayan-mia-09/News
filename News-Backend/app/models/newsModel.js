

import mongoose from 'mongoose';

const DataSchema =  mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
  },
  content: {
    type: String,
    required: true,
  },
  author: {
   User: { type: mongoose.Schema.Types.ObjectId, ref: 'User' , require: true}
  },
  category: {
    type: String,
    enum: ['Politics', 'Sports', 'Tech', 'Entertainment', 'Other'],
    default: 'Other',
  },
  publishedAt: {
    type: Date,
    default: Date.now,
  },
  isPublished: {
    type: Boolean,
    default: false,
  },
  imageUrl: {
    type: String, require: true
  },
}, {
  timestamps: true,
   versionKey: false,
});

const newsModel = mongoose.model('News', DataSchema);
export default newsModel;
;