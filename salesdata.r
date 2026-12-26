# Exercise: Grouped bar plot of seasonal product sales
# Fix: The original script passed `names.arg = products` (length 3) to a
# 3x6 matrix, where `barplot()` expects one label per column (length 6).
# Transposing with `t(sales_data)` groups bars by product and colors by season,
# matching the title "Product Sales in Seasons".

products <- c("Phone", "Laptop", "Earbuds")
seasons <- c("Spring", "Summer", "Monsoon", "Autumn", "Pre-winter", "Winter")

sales_data <- matrix(
  c(
    100, 120, 80, 90, 110, 130,
    150, 180, 120, 100, 130, 110,
    80, 90, 110, 120, 100, 70
  ),
  nrow = length(products),
  ncol = length(seasons),
  byrow = TRUE
)

palette_colors <- c("#1E3A5F", "#C2410C", "#0F766E", "#D97706", "#64748B", "#4F46E5")

barplot(
  t(sales_data),
  beside = TRUE,
  col = palette_colors,
  names.arg = products,
  xlab = "Product",
  ylab = "Units Sold",
  main = "Product Sales in Seasons"
)
legend("topright", legend = seasons, fill = palette_colors, cex = 0.85)
