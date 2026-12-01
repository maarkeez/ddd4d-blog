+++
title = '{{ replace .File.ContentBaseName "-" " " | strings.FirstUpper }}'
# Day the idea was first consolidated in Obsidian, not the publish day (see CONTENT.md)
date = '{{ now.Format "2006-01-02" }}'
draft = true
description = ''

# Reading order inside the saga: part 1 = weight 1, part 2 = weight 2, ...
weight = 1
# Saga parts are not Diátaxis-typed. Tags link them to the rest of the blog.
tags = []
+++
