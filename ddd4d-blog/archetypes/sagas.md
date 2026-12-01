+++
title = '{{ replace .File.ContentBaseName "-" " " | strings.FirstUpper }}'
date = '{{ .Date }}'
draft = true
description = ''

# Reading order inside the saga: part 1 = weight 1, part 2 = weight 2, ...
weight = 1
# Saga parts are not Diátaxis-typed. Tags link them to the rest of the blog.
tags = []
+++
