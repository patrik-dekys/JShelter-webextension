#!/usr/bin/env python3
"""
Generates site versions corresponding to the 3 most recent release tags
"""
import subprocess

# get the latest 3 tags
result = subprocess.check_output("git tag", shell=True)
print(result)
test = result.decode('utf-8').split('\n')

tags = [tag for tag in result.decode('utf-8').split('\n') if tag]

for tag in tags[-3:]:
	subprocess.call(f'pelican content/ -o output/{tag}/ -s pelicanconf.py', shell=True)
