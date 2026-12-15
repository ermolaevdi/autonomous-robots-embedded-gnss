var spi = new SPI();
spi.setup({mosi:B15,miso:B14,sck:B12});
E.connectSDCard(spi,P4);
console.log(require("fs").readdirSync());