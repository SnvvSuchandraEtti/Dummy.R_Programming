# Exercise: Calculate per-participant and average weight loss
# Fix: `before` was undefined in the original script, causing an object-not-found error.
# Added clearly labeled sample `before` values and collapsed output for readability.

before <- c(72, 70, 85, 75, 100) # sample baseline weights (kg)
after <- c(67, 65, 79, 70, 93)   # original post-program weights (kg)

if (length(before) != length(after)) {
  stop("`before` and `after` vectors must have the same length.")
}

weight_lost <- before - after
average_weight_lost <- mean(weight_lost)

print(paste("Amount of weight lost (kg):", paste(weight_lost, collapse = ", ")))
print(paste("Average amount of weight lost (kg):", average_weight_lost))
