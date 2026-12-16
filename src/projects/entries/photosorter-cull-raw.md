---
title: Photo Sorter/Cull RAW
date: 2026-12-12
summary: Automated digital photography file sorting
stack: Python
---

## What it is

PhotoSorter solved one major issue I had with digital photography file management: organizing JPG and RAW file types in separate folders.

This is primarily to make viewing files with the native Windows photos app and importing RAW files into Adobe Lightroom much easier. I don't want to import JPGs into Lightroom, they're not very editable. In the same vein, I don't want to open RAW files with Windows photos app because they take longer to load, and loading them from a NAS (network attached storage) takes even longer. This simple script rounds up all the .JPGs and puts them into a JPG folder, and all the .RAWs (for Fujifilm, they're .RAFs, but potato potato) and puts them into a RAW folder.

CullRAW is an extension of PhotoSorter, as it uses the same file structure, but it "syncs" the files between the JPG and RAW directories. The process of culling is when photographers review the images and delete the ones they deem unnecessary. For me, I wrote this because I was shooting cars in motion at an autocross event, so I was using the Continuous shooting modes, and there were a lot of images that needed to be culled. I mentioned the Windows photos app before, but I use that to view the images in the JPG folder and cull what I don't need. Then, I use CullRAW to remove the same images from the RAW directory. This way, if I import files into Lightroom, I'm not importing files I don't care to edit.

Both of these scripts are designed to be passed a file from Windows via the "Send to" menu, so they do not need to be called manually with a command prompt window.

## How it works

Both scripts use a built-in function of Python called `glob`, which finds files or paths matching certain criteria. I'll start with PhotoSorter, since that came first.

PhotoSorter was designed to be used from the "Send To" menu on Windows. Using the "Send To" menu allows the selected file to be seen by Python as the `sys.argv[1]` object. Then, I use `os.path` to find the source directory. Next, I check if the new directories exist with a simple `if` statement, if they don't exist, then I make the two new directories in the source directory: `JPG` and `RAW`. The magic of moving files is in the `for` loops. Using `glob.glob`, which calls the glob function of the glob module, with the search criteria of `*.jpg`. The asterisk acts as a wildcard to select all files with file extension `.jpg`. Each time the loop runs, it finds a JPG file, assigns the source directory, appends the file name, then assigns the destination directory, appends the file name again, and then uses `shutil.move` to move the files. This does not copy and paste the files, which can mess with metadata if you're not using the correct version of copy. The same process flow happens with the RAW files, however there is a catch. Not all camera systems use the same file types, so YMMV here. I use a Fujifilm camera, so my RAW files are `.RAF`. Some other camera companies may use true `.RAW` files. Canon uses `.CR3`, Sony uses `.ARW`, because apparently they can't spell RAW correctly (/s). That bit of the code may need to be revised to suit your needs.

CullRAW operates on similar principles, using many of the same functions. It is important to note that CullRAW expects the PhotoSorter file tree to work properly. Any file can be used for culling. Again, this is meant to be used from the "Send To" menu on Windows. So the file used for culling is seen as `sys.argv[1]`. I use pathlib's `Path` function, to be able to use the `.parent` property. This is what allows me to use any file, RAW or JPG, for the file to send to the Python script. I am finding the parent directory of the file sent via "Send To," finding _its_ parent directory, and then creating variables with the file tree from PhotoSorter; telling the script where the JPG and RAW folders are relative to the outermost folder. The file tree below should help visualize this.

```
.
└── Photo Folder/ (.parent.parent)
├── JPG/ (.parent)
│ ├── Picture1.jpg
│ ├── Picture2.jpg
│ ├── Picture3.jpg
│ └── Picture4.jpg
└── RAW/ (.parent)
├── Picture1.RAF
├── Picture2.RAF
├── Picture3.RAF
└── Picture4.RAF
```

After the directories are assigned, the script uses `glob.glob` again to search the `JPG` folder and saves the output in a list format. The next line removes the file extension from each list item. The nested loops following the change directory to the `RAW` folder do most of the work. The for loop uses `glob.glob` to pull out the files ending in `.RAF`, but this time it's only looking at the first index, `(val)[0]`, which is the data before the file extension, the file name. The next `if` statement looks for the file from the `for` loop in the `jpg_list`. If the file does not exist in the `jpg_list`, it creates a temporary directory for deleted files, and moves the file to the new directory using `shutil.move` again. The script finishes with `send2trash` which sends the files to the recycle bin on Windows, instead of permanently deleting them. This is helpful in case files are removed that should not have been removed, there is still the option to recover files via the recycle bin.

## Conclusion

These two scripts have been used numerous times to organize my photography folders and to cull through thousands of images. When they say "automate the boring things with Python," this is what they mean. It takes a few minutes to select all of the JPGs from the RAWs, and then move them to a new folder, then cull through images and keep both directories matching. It's boring work that can be done much faster with the right tools. I may not have known a lot about Python when I started writing these, but through many a Google search, and lots of debugging lines, I managed to figure out the art of automating boring things, and I quite like the results.

## Links

<a href="https://github.com/thepanduuh/photosorter">PhotoSorter can be found here.</a>

<a href="https://github.com/thepanduuh/cullraw">CullRAW can be found here.</a>
