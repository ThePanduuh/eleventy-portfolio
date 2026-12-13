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

PhotoSorter takes in a file, either JPG or RAW, from the Windows "Send To" menu. This allows the file to be seen by Python as the `sys.argv[1]` object. Then, I use `os.path` to find the source directory. Next, I check if the new directories exist with a simple `if` statement, if they don't exist, then I make the two new directories in the source directory; `JPG` and `RAW`.

## Links

<a href="https://github.com/thepanduuh/photosorter">PhotoSorter can be found here.</a>

<a href="https://github.com/thepanduuh/cullraw">CullRAW can be found here.</a>
