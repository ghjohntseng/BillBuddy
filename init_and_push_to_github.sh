#!/bin/bash
cd /mnt/data/BillBuddy
git init
git config user.name 'ghjohntseng'
git config user.email 'zengjunjie5856@gmail.com'
git add .
git commit -m 'Initial commit for BillBuddy App 🚀'
git remote add origin https://github.com/ghjohntseng/BillBuddy.git
git branch -M main
git push -u origin main