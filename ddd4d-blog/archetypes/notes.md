+++
title = '{{ replace .File.ContentBaseName "-" " " | strings.FirstUpper }}'
# Day the idea was first consolidated in Obsidian, not the publish day (see CONTENT.md)
date = '{{ now.Format "2006-01-02" }}'
draft = true
description = ''

# One Diátaxis type: tutorial | how-to | explanation | reference
diataxis = ['explanation']
# One or more hand-picked topics (folders in content/topics/)
topics = ['domain-driven-design']
# Free-form Zettelkasten tags, lowercase-with-dashes
tags = []
+++
