filename = input("file in: ")
outfilename = input("file out: ")

with open(filename, "r") as f:
    contents = f.read()
    contents = contents.replace("\n", "").replace("\t", "")
    for i in range(2,100): #deletes up to 100 spaces in a row, nice and lazy
        contents = contents.replace(" "*i, "")
    contents = "javascript:" + contents
    with open(outfilename, "w") as o:
        o.write(contents)
