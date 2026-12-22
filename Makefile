.PHONY: setup serve build schedule pdf clean help

VENV := .venv
BIN  := $(VENV)/bin

help:
	@echo "make setup   create .venv and install the site tools"
	@echo "make serve   preview the site at http://localhost:8000"
	@echo "make build   build the site into ./site (fails on errors)"
	@echo "make schedule  rebuild the class index from data/2027.toml"
	@echo "make pdf     build the site and print the syllabus to docs/assets/capstone-school-syllabus.pdf"
	@echo "make clean   delete ./site"

setup:
	python3 -m venv $(VENV)
	$(BIN)/pip install --quiet --upgrade pip
	$(BIN)/pip install --quiet -r requirements.txt
	@echo "Done. Next: make serve"

serve:
	$(BIN)/zensical serve

build:
	$(BIN)/zensical build --clean

schedule:
	python3 scripts/gen-schedule.py

pdf:
	./scripts/make-pdf.sh

clean:
	$(RM) -r site
