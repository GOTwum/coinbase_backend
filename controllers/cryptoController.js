import Crypto from '../models/Crypto.js';

export const getAllCryptos = async (req, res, next) => {
  try {
    const cryptos = await Crypto.find().sort({ createdAt: -1 });
    res.json({ data: cryptos });
  } catch (error) {
    next(error);
  }
};

export const getTopGainers = async (req, res, next) => {
  try {
    const gainers = await Crypto.find().sort({ change24h: -1 });
    res.json({ data: gainers });
  } catch (error) {
    next(error);
  }
};

export const getNewListings = async (req, res, next) => {
  try {
    const latest = await Crypto.find().sort({ createdAt: -1 });
    res.json({ data: latest });
  } catch (error) {
    next(error);
  }
};

export const createCrypto = async (req, res, next) => {
  try {
    const { name, symbol, price, image, change24h } = req.body;
    if (!name || !symbol || price === undefined || change24h === undefined) {
      return res.status(400).json({ message: 'Name, symbol, price, and 24h change are required.' });
    }

    const crypto = await Crypto.create({
      name,
      symbol,
      price: Number(price),
      image: image || '',
      change24h: Number(change24h),
    });

    res.status(201).json({ message: 'Crypto added successfully', data: crypto });
  } catch (error) {
    next(error);
  }
};
