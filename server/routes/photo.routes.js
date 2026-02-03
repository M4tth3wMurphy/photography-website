import { Router } from 'express';
import { getPublicPhotos, getFeaturedPhotos, getPhotoById, getPhotosByAlbumId } from "../controllers/photo.controller.js";

const router = Router();

router.get('/', getPublicPhotos);
router.get('/featured', getFeaturedPhotos);
router.get('/album/:albumId', getPhotosByAlbumId);
router.get('/:id', getPhotoById);

export default router;