

import newsModel from '../models/newsModel.js';

export const createNewsService = async (data) => {
  const news = new newsModel(data);
  return await news.save();
};

export const getAllNewsService = async () => {
  return await newsModel.find({ isPublished: true }).sort({ publishedAt: -1 });
};

export const getNewsByIdService = async (id) => {
  return await newsModel.findById(id);
};

export const updateNewsService = async (id, data) => {
  return await newsModel.findByIdAndUpdate(id, data, {
    new: true,
    runValidators: true,
  });
};

export const deleteNewsService = async (id) => {
  return await newsModel.findByIdAndDelete(id);
};
