# Exercise: Interactive user input via readline()
# Note: In non-interactive Rscript mode, readline() returns an empty string,
# so fallback demo values are applied when input is blank.

Name <- readline(prompt = "Enter the Name: ")
College <- readline(prompt = "Enter the College: ")
Branch <- readline(prompt = "Enter the Branch: ")

if (!nzchar(Name)) Name <- "Demo Student"
if (!nzchar(College)) College <- "Sample College"
if (!nzchar(Branch)) Branch <- "Computer Science"

print(paste("My name is", Name, "I am studying in", College, "and of the branch", Branch))
print(paste("R Version:", R.version.string))
