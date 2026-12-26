# Exercise: Inspect workspace objects and their classes
# Fix: R is case-sensitive — replaced `Class(...)` with `class(...)`.
# Added sample objects so running in a clean R session produces meaningful output.

label <- "demo"
values <- c(10, 20, 30)

objects <- ls()
if (length(objects) == 0) {
  print("Workspace is empty.")
} else {
  for (object in objects) {
    print(object)
    print(class(get(object)))
  }
}
