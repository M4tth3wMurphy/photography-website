import { Router } from 'express';
import { getPublicPhotos, getFeaturedPhotos, getPhotoById } from "../controllers/photo.controller.js";

const router = Router();

router.get('/', getPublicPhotos);
router.get('/featured', getFeaturedPhotos);
router.get('/:id', getPhotoById);

export default router;