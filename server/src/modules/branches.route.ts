/**
 * Branch routes. Listing branches is public; creating, editing and
 * deleting a branch needs an admin.
 */
import { Router } from 'express';
import { authorize, protect } from '../middlewares/auth.js';
import {
  createBranch,
  deleteBranch,
  getBranch,
  listBranches,
  updateBranch,
} from './branches/branch.controller.js';

const router = Router();

router.get('/', listBranches);
router.get('/:id', getBranch);

router.use(protect, authorize('admin'));
router.post('/', createBranch);
router.patch('/:id', updateBranch);
router.delete('/:id', deleteBranch);

export const BranchRoutes = router;
