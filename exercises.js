window.R_EXERCISES = [
  {
    "id": "hello-bro",
    "filename": "hello bro.r",
    "title": "Hello World",
    "category": "Basics",
    "summary": "Prints a greeting string to the R console.",
    "trace": "[1] \"Hello Bro!\"",
    "runNote": "Verify locally with Rscript.",
    "code": "print(\"Hello Bro!\")"
  },
  {
    "id": "sum-diff-prod",
    "filename": "sum difference product.r",
    "title": "Sum, Difference & Product",
    "category": "Basics",
    "summary": "Assigns two integers (10 and 22) using <- and =, then prints their sum, difference, and product.",
    "trace": "[1] \"sum\"\n[1] 32\n[1] \"difference\"\n[1] -12\n[1] \"product\"\n[1] 220",
    "runNote": "Verify locally with Rscript.",
    "code": "n1<-10\nn2<-22\nn3=n1+n2\nn4=n1-n2\nn5=n1*n2\n\nprint(\"sum\")\nprint(n3)\nprint(\"difference\")\nprint(n4)\nprint(\"product\")\nprint(n5)"
  },
  {
    "id": "readline",
    "filename": "readline.r",
    "title": "Interactive User Input",
    "category": "Basics",
    "summary": "Prompts for name, college, and branch via readline() and displays them along with R.version.string.",
    "bugFix": "Added fallback demo values when readline() returns empty strings in non-interactive Rscript mode.",
    "trace": "Prompts interactively for Name, College, and Branch; defaults to \"Demo Student\", \"Sample College\", and \"Computer Science\" if blank.",
    "runNote": "Run interactively in R or RStudio to type custom input.",
    "code": "# Exercise: Interactive user input via readline()\n# Note: In non-interactive Rscript mode, readline() returns an empty string,\n# so fallback demo values are applied when input is blank.\n\nName <- readline(prompt = \"Enter the Name: \")\nCollege <- readline(prompt = \"Enter the College: \")\nBranch <- readline(prompt = \"Enter the Branch: \")\n\nif (!nzchar(Name)) Name <- \"Demo Student\"\nif (!nzchar(College)) College <- \"Sample College\"\nif (!nzchar(Branch)) Branch <- \"Computer Science\"\n\nprint(paste(\"My name is\", Name, \"I am studying in\", College, \"and of the branch\", Branch))\nprint(paste(\"R Version:\", R.version.string))"
  },
  {
    "id": "rev-num",
    "filename": "rev num.r",
    "title": "Reverse Number Sequence",
    "category": "Vectors & Math",
    "summary": "Creates a descending integer sequence from 13 down to 1 using the colon operator (13:1).",
    "trace": "[1] 13 12 11 10  9  8  7  6  5  4  3  2  1",
    "runNote": "Verify locally with Rscript.",
    "code": "reverse_order <- 13:1\nprint(reverse_order)"
  },
  {
    "id": "cumsum",
    "filename": "Cummilative sum.r",
    "title": "Cumulative Sum",
    "category": "Vectors & Math",
    "summary": "Computes running totals over c(12, 13, 14, 15, 16) with cumsum().",
    "trace": "[1] 12 25 39 54 70",
    "runNote": "Original filename spelling preserved so links/history stay intact.",
    "code": "numbers <- c(12, 13, 14, 15, 16)\ncumulative_sum <- cumsum(numbers)\nprint(cumulative_sum)"
  },
  {
    "id": "vector1",
    "filename": "vector1.r",
    "title": "Element-wise Vector Multiplication",
    "category": "Vectors & Math",
    "summary": "Multiplies two equal-length numeric vectors element by element using *.",
    "trace": "[1]  2 12 30",
    "runNote": "Verify locally with Rscript.",
    "code": "\nvector1 <- c(2, 4, 6)\nvector2 <- c(1, 3, 5)\nresult <- vector1 * vector2\nprint(result)"
  },
  {
    "id": "smp",
    "filename": "smp.r",
    "title": "Handling NaN Values",
    "category": "Vectors & Math",
    "summary": "Strips NaN via !is.na(vector), then computes sum, mean, and product safely.",
    "trace": "[1] \"Sum: 25 Mean: 5 Product: 1680\"",
    "runNote": "In R, is.na(NaN) evaluates to TRUE, so !is.na() removes both NA and NaN.",
    "code": "vector <- c(3, 5, 7, NaN, 2, 8)\nvector <- vector[!is.na(vector)]  \nsum_result <- sum(vector)\nmean_result <- mean(vector)\nprod_result <- prod(vector)\nprint(paste(\"Sum:\", sum_result, \"Mean:\", mean_result, \"Product:\", prod_result))"
  },
  {
    "id": "ssmm",
    "filename": "ssmm.r",
    "title": "Sequence, Sum, Mean & Median",
    "category": "Vectors & Math",
    "summary": "Demonstrates seq(199, 299), descending sum(22:8), mean(42:60), and median(42:60).",
    "trace": "seq(199, 299): 101 integers from 199 to 299\nsum(22:8): 225\nmean(42:60): 51\nmedian(42:60): 51",
    "runNote": "Verify locally with Rscript.",
    "code": "print(seq(199,299))\nprint(sum(22:8))\nprint(mean(42:60))\nprint(median(42:60))"
  },
  {
    "id": "weight-loss",
    "filename": "weight loss.r",
    "title": "Participant Weight Loss",
    "category": "Vectors & Math",
    "summary": "Subtracts after-weights from baseline weights and computes the group mean.",
    "bugFix": "`before` was undefined in the original script. Added labeled sample baseline weights c(72, 70, 85, 75, 100), a length check, and collapsed output formatting.",
    "trace": "[1] \"Amount of weight lost (kg): 5, 5, 6, 5, 7\"\n[1] \"Average amount of weight lost (kg): 5.6\"",
    "runNote": "Uses sample `before` values clearly labeled in the script.",
    "code": "# Exercise: Calculate per-participant and average weight loss\n# Fix: `before` was undefined in the original script, causing an object-not-found error.\n# Added clearly labeled sample `before` values and collapsed output for readability.\n\nbefore <- c(72, 70, 85, 75, 100) # sample baseline weights (kg)\nafter <- c(67, 65, 79, 70, 93)   # original post-program weights (kg)\n\nif (length(before) != length(after)) {\n  stop(\"`before` and `after` vectors must have the same length.\")\n}\n\nweight_lost <- before - after\naverage_weight_lost <- mean(weight_lost)\n\nprint(paste(\"Amount of weight lost (kg):\", paste(weight_lost, collapse = \", \")))\nprint(paste(\"Average amount of weight lost (kg):\", average_weight_lost))"
  },
  {
    "id": "mat",
    "filename": "mat.r",
    "title": "cbind vs rbind Matrices",
    "category": "Matrices",
    "summary": "Builds two 3x3 matrices from the same three vectors using column-binding (cbind) and row-binding (rbind).",
    "trace": "m1 columns are a, b, c ([1,4,7] etc.);\nm2 rows are a, b, c ([1,2,3] etc.).",
    "runNote": "Verify exact formatting in R.",
    "code": "a<-c(1,2,3)\nb<-c(4,5,6)\nc<-c(7,8,9)\nm1<-cbind(a,b,c)\nm2<-rbind(a,b,c)\nprint(m1)\nprint(m2)"
  },
  {
    "id": "matr",
    "filename": "matr.r",
    "title": "Column-Bound Matrix",
    "category": "Matrices",
    "summary": "Minimal example combining three numeric vectors into columns via cbind().",
    "trace": "     a b c\n[1,] 1 4 7\n[2,] 2 5 8\n[3,] 3 6 9",
    "runNote": "Verify locally with Rscript.",
    "code": "\na <- c(1, 2, 3)\nb <- c(4, 5, 6)\nc <- c(7, 8, 9)\nmatrix_result <- cbind(a, b, c)\nprint(matrix_result)"
  },
  {
    "id": "divby",
    "filename": "divby 5 and 2.r",
    "title": "Divisibility Loop (1 to 50)",
    "category": "Loops & Logic",
    "summary": "Loops through 1..50 and tags multiples of both 2 and 5 (XY), only 2 (Y), or only 5 (N).",
    "bugFix": "Replaced vectorized `&` with scalar `&&` inside `if` and included the number `n` in each printed line.",
    "trace": "2 -> Y, 4 -> Y, 5 -> N, 6 -> Y, 8 -> Y, 10 -> XY, ... 50 -> XY",
    "runNote": "Verify full 30-line output with Rscript.",
    "code": "# Exercise: Divisibility check for 1..50 (XY = div by 2 and 5, Y = by 2, N = by 5)\n# Fix: Replaced vectorized `&` with scalar `&&` inside `if`, and included `n` in output.\n\nfor (n in 1:50) {\n  if (n %% 2 == 0 && n %% 5 == 0) {\n    print(paste(n, \"-> XY\"))\n  } else if (n %% 2 == 0) {\n    print(paste(n, \"-> Y\"))\n  } else if (n %% 5 == 0) {\n    print(paste(n, \"-> N\"))\n  }\n}"
  },
  {
    "id": "abc",
    "filename": "abc.r",
    "title": "Unique Characters in String",
    "category": "Strings & Workspace",
    "summary": "Splits \"abc123xyz\" into individual characters with strsplit() and filters duplicates using unique().",
    "trace": "[1] \"a\" \"b\" \"c\" \"1\" \"2\" \"3\" \"x\" \"y\" \"z\"",
    "runNote": "Verify locally with Rscript.",
    "code": "input_string <- \"abc123xyz\"\nunique_elements <- unique(strsplit(input_string, '')[[1]])\nprint(unique_elements)"
  },
  {
    "id": "ls-str",
    "filename": "ls.str.r",
    "title": "List Workspace Classes",
    "category": "Strings & Workspace",
    "summary": "Iterates through objects returned by ls() and prints each object name and its R class.",
    "bugFix": "Fixed case-sensitivity bug (`Class(...)` -> `class(...)`) and added demo objects so clean sessions print useful output.",
    "trace": "\"label\" -> \"character\", \"values\" -> \"numeric\"",
    "runNote": "Verify locally with Rscript.",
    "code": "# Exercise: Inspect workspace objects and their classes\n# Fix: R is case-sensitive — replaced `Class(...)` with `class(...)`.\n# Added sample objects so running in a clean R session produces meaningful output.\n\nlabel <- \"demo\"\nvalues <- c(10, 20, 30)\n\nobjects <- ls()\nif (length(objects) == 0) {\n  print(\"Workspace is empty.\")\n} else {\n  for (object in objects) {\n    print(object)\n    print(class(get(object)))\n  }\n}"
  },
  {
    "id": "source",
    "filename": "source.r",
    "title": "ls() and ls.str() Summary",
    "category": "Strings & Workspace",
    "summary": "Creates a character variable and numeric variable, then prints ls() and ls.str().",
    "trace": "Lists \"a\" and \"n\" with their types (num 25, chr \"Harry\").",
    "runNote": "Verify locally with Rscript.",
    "code": "n = \"Harry\"\na = 25\nprint(ls())\nprint(ls.str())"
  },
  {
    "id": "new-project",
    "filename": "new project.r",
    "title": "Simple Bar Chart",
    "category": "Bar Plots",
    "summary": "Plots the 5-value vector c(17, 32, 8, 53, 1) as a basic vertical bar chart.",
    "runNote": "SVG preview generated directly from vector A = c(17, 32, 8, 53, 1). Run in RStudio or Rscript for base-R rendering.",
    "chart": {
      "title": "Bar-Chart",
      "labels": [
        "1",
        "2",
        "3",
        "4",
        "5"
      ],
      "series": [
        {
          "name": "A",
          "color": "#1E3A5F",
          "values": [
            17,
            32,
            8,
            53,
            1
          ]
        }
      ]
    },
    "code": "\nA <- c(17, 32, 8, 53, 1)\n\n# Plot the bar chart\nbarplot(A, xlab = \"X-axis\", ylab = \"Y-axis\", main =\"Bar-Chart\")"
  },
  {
    "id": "forrest",
    "filename": "forrest.r",
    "title": "Animal Counts by Forest",
    "category": "Bar Plots",
    "summary": "Displays a grouped barplot of Lion, Tiger, and Elephant counts across four forests with a top-right legend.",
    "runNote": "SVG preview generated directly from the 3x4 `values` matrix in forrest.r. Original filename spelling preserved.",
    "chart": {
      "title": "COUNT OF ANIMALS",
      "labels": [
        "Nalamala",
        "Sheshachalam",
        "Maredumilli",
        "Amazon"
      ],
      "series": [
        {
          "name": "Lion",
          "color": "#2563EB",
          "values": [
            2,
            4,
            6,
            8
          ]
        },
        {
          "name": "Tiger",
          "color": "#64748B",
          "values": [
            10,
            12,
            14,
            16
          ]
        },
        {
          "name": "Elephant",
          "color": "#0F172A",
          "values": [
            18,
            20,
            26,
            30
          ]
        }
      ]
    },
    "code": "animals <- c(\"Lion\", \"Tiger\", \"Elephant\")\nforests <- c(\"Nalamala\", \"Sheshachalam\", \"Maredumilli\", \"Amazon\")\nfilling <- c(\"blue\", \"grey\", \"black\")\nvalues <- matrix(c(2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 26, 30), nrow = 3, ncol = 4, byrow = TRUE)\n\n# Create barplot\nbarplot(values, xlab = \"FOREST\", ylab = \"ANIMAL\", main = \"COUNT OF ANIMALS\", names.arg = forests, col = filling, beside = TRUE)\n\n# Add legend\nlegend(\"topright\", legend = animals, fill = filling)"
  },
  {
    "id": "salesdata",
    "filename": "salesdata.r",
    "title": "Seasonal Product Sales",
    "category": "Bar Plots",
    "summary": "Grouped bar chart comparing Phone, Laptop, and Earbuds unit sales across six seasons.",
    "bugFix": "Transposed matrix (t(sales_data)) so names.arg = products (length 3) matches the 3 groups and legend = seasons (length 6) matches the 6 bar colors per group.",
    "runNote": "SVG preview generated directly from t(sales_data) in salesdata.r.",
    "chart": {
      "title": "Product Sales in Seasons",
      "labels": [
        "Phone",
        "Laptop",
        "Earbuds"
      ],
      "series": [
        {
          "name": "Spring",
          "color": "#1E3A5F",
          "values": [
            100,
            150,
            80
          ]
        },
        {
          "name": "Summer",
          "color": "#C2410C",
          "values": [
            120,
            180,
            90
          ]
        },
        {
          "name": "Monsoon",
          "color": "#0F766E",
          "values": [
            80,
            120,
            110
          ]
        },
        {
          "name": "Autumn",
          "color": "#D97706",
          "values": [
            90,
            100,
            120
          ]
        },
        {
          "name": "Pre-winter",
          "color": "#64748B",
          "values": [
            110,
            130,
            100
          ]
        },
        {
          "name": "Winter",
          "color": "#4F46E5",
          "values": [
            130,
            110,
            70
          ]
        }
      ]
    },
    "code": "# Exercise: Grouped bar plot of seasonal product sales\n# Fix: The original script passed `names.arg = products` (length 3) to a\n# 3x6 matrix, where `barplot()` expects one label per column (length 6).\n# Transposing with `t(sales_data)` groups bars by product and colors by season,\n# matching the title \"Product Sales in Seasons\".\n\nproducts <- c(\"Phone\", \"Laptop\", \"Earbuds\")\nseasons <- c(\"Spring\", \"Summer\", \"Monsoon\", \"Autumn\", \"Pre-winter\", \"Winter\")\n\nsales_data <- matrix(\n  c(\n    100, 120, 80, 90, 110, 130,\n    150, 180, 120, 100, 130, 110,\n    80, 90, 110, 120, 100, 70\n  ),\n  nrow = length(products),\n  ncol = length(seasons),\n  byrow = TRUE\n)\n\npalette_colors <- c(\"#1E3A5F\", \"#C2410C\", \"#0F766E\", \"#D97706\", \"#64748B\", \"#4F46E5\")\n\nbarplot(\n  t(sales_data),\n  beside = TRUE,\n  col = palette_colors,\n  names.arg = products,\n  xlab = \"Product\",\n  ylab = \"Units Sold\",\n  main = \"Product Sales in Seasons\"\n)\nlegend(\"topright\", legend = seasons, fill = palette_colors, cex = 0.85)"
  }
];
