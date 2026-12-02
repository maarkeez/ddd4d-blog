+++
# Publishing slot: next Tuesday or Thursday after the newest post (see CONTENT.md)
date = '{{ now.Format "2006-01-02" }}'
draft = true
title = '{{ replace .File.ContentBaseName "-" " " | title }}'
+++
