import Album from "../models/Album.js";
import Photo from "../models/Photo.js";

export const getPublicAlbums = async (req, res) => {
  try {
    const albums = await Album.find({ isPublic: true })
      .sort({ eventDate: -1, createdAt: -1 });

    res.json(albums);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch albums" });
  }
};

export const getAlbumBySlug = async (req, res) => {
  try {
    const album = await Album.findOne({
      slug: req.params.slug,
      isPublic: true
    });

    if (!album) {
      return res.status(404).json({ message: "Album not found" });
    }

    res.json(album);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch album" });
  }
};

export const getAlbumPhotos = async (req, res) => {
  try {
    const album = await Album.findOne({
      slug: req.params.slug,
      isPublic: true
    });

    if (!album) {
      return res.status(404).json({ message: "Album not found" });
    }

    const photos = await Photo.find({
      album: album._id,
      isPublic: true
    }).sort({ createdAt: 1 });

    res.json(photos);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch photos" });
  }
};
