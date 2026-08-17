VERSION=$(shell jq -r .version package.json)
DATE=$(shell date +%F)

all: index.html components.html

clean:
	rm -f index.html components.html

index.html: demo/index.md demo/template.html Makefile
	pandoc --toc -s --css src/reset.css --css src/index.css -Vversion=v$(VERSION) -Vdate=$(DATE) -i $< -o $@ --template=demo/template.html

# The components layer. Same pipeline and template as index.html, with the
# three added stylesheets appended — order matters, tokens.css must be parsed
# after index.css for its bridge to take effect.
components.html: demo/components.md demo/template.html Makefile
	pandoc --toc -s --css src/reset.css --css src/index.css --css src/tokens.css --css src/components.css --css src/a11y.css -Vversion=v$(VERSION) -Vdate=$(DATE) -i $< -o $@ --template=demo/template.html

check: components.html
	python3 tools/check-contrast.py src/tokens.css
	node tools/check-grid.js components.html

.PHONY: all clean check
