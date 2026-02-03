import Photo from "../models/Photo.js";

export const getPublicPhotos = async (req, res, next) => {
  try {
    const photos = await Photo.find({ isPublic: true })
      .sort({ createdAt: -1 });

    res.json(photos);
  } catch (error) {
    next(error);
  }
};

export const getFeaturedPhotos = async (req, res, next) => {
  try {
    const photos = await Photo.find({
      isPublic: true,
      featured: true
    }).sort({ createdAt: -1 });

    res.json(photos);
  } catch (error) {
    next(error);
  }
};

export const getPhotoById = async (req, res, next) => {
  try {
    const photo = await Photo.findById(req.params.id);

    if (!photo || !photo.isPublic) {
      res.status(404);
      throw new Error("Photo not found");
    }

    res.json(photo);
  } catch (error) {
    next(error);
  }
};

export const getPhotosByAlbumId = async (req, res, next) => {
  try {
    const photos = await Photo.find({
      album: req.params.albumId,
      isPublic: true
    }).sort({ createdAt: 1 });

    res.json(photos);
  } catch (error) {
    next(error);
  }
};

