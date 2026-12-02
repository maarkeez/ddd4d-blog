+++
title = '{{ replace .File.ContentBaseName "-" " " | strings.FirstUpper }}'
# Publishing slot: next Tuesday or Thursday after the newest post (see CONTENT.md)
date = '{{ now.Format "2006-01-02" }}'
draft = true
description = ''

# Reading order inside the saga: part 1 = weight 1, part 2 = weight 2, ...
weight = 1
# Saga parts are not Diátaxis-typed. Tags link them to the rest of the blog.
tags = []
+++
