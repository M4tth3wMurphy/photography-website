import express from "express";
import {
  getPublicAlbums,
  getAlbumBySlug,
  getAlbumPhotos
} from "../controllers/album.controller.js";

const router = express.Router();

router.get("/", getPublicAlbums);
router.get("/:slug", getAlbumBySlug);
router.get("/:slug/photos", getAlbumPhotos);

export default router;
