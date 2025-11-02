const express = require("express");
const router = express.Router({ mergeParams: true });
const wrapAsync = require("../utils/wrapAsync.js");
const ExpressError = require("../utils/ExpressError.js");
const Review = require("../models/review.js");
const Listing = require("../models/listing.js");
const { validateReview, isLoggedIn, isreviewAuthor } = require("../middleware.js");
const reviewController = require("../controllers/reviews.js");

// const validateReview = (req, res, next) => {
//   let {error}= reviewSchema.validate(req.body);

//    if(error) {
//     let errMsg = error.details.map((el) => {
//       if(Array.isArray(el.message)){
//         el.message.join(",")
//       }
//     })
//     throw new ExpressError(404, errMsg );
//    } else {
//     next();
//    }
// }

// post Review Route

router.post(
  "/",
  isLoggedIn,
  validateReview,
  wrapAsync(reviewController.createReview)
);

// Delete Review Route

router.delete(
  "/:reviewId",
  isLoggedIn,
  isreviewAuthor,
  wrapAsync(reviewController.destroyReview)
);

module.exports = router;
