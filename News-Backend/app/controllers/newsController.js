
import {
  createNewsService,
  getAllNewsService,
  getNewsByIdService,
  updateNewsService,
  deleteNewsService,
} from '../services/newsService.js';

export const createNews = async (req, res) => {
  try {
    const savedNews = await createNewsService(req.body);
    res.status(201).json(savedNews);
  } catch (error) {
    res.status(400).json({ message: 'Failed to create news', error });
  }
};

export const getAllNews = async (req, res) => {
  try {
    const newsList = await getAllNewsService();
    res.json(newsList);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch news', error });
  }
};

export const getNewsById = async (req, res) => {
  try {
    const news = await getNewsByIdService(req.params.id);
    if (!news) return res.status(404).json({ message: 'News not found' });
    res.json(news);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch news', error });
  }
};

export const updateNews = async (req, res) => {
  try {
    const updated = await updateNewsService(req.params.id, req.body);
    if (!updated) return res.status(404).json({ message: 'News not found' });
    res.json(updated);
  } catch (error) {
    res.status(400).json({ message: 'Failed to update news', error });
  }
};

export const deleteNews = async (req, res) => {
  try {
    const deleted = await deleteNewsService(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'News not found' });
    res.json({ message: 'News deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to delete news', error });
  }
};
