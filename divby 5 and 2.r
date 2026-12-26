# Exercise: Divisibility check for 1..50 (XY = div by 2 and 5, Y = by 2, N = by 5)
# Fix: Replaced vectorized `&` with scalar `&&` inside `if`, and included `n` in output.

for (n in 1:50) {
  if (n %% 2 == 0 && n %% 5 == 0) {
    print(paste(n, "-> XY"))
  } else if (n %% 2 == 0) {
    print(paste(n, "-> Y"))
  } else if (n %% 5 == 0) {
    print(paste(n, "-> N"))
  }
}
