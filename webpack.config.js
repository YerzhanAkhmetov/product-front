const HtmlWebpackPlugin = require('html-webpack-plugin');
const MiniCssExtractPlugin = require('mini-css-extract-plugin');

let mode = 'development'
//для провекри установленных занчений в package.json
if (process.env.NODE_ENV === 'production') {
    mode = 'production'
}
console.log(mode + ' mode: ');

//установка зависимостей
module.exports = {
    mode: mode,
    entry: {
        main: './src/index.js',            // Основной файл JS (main.js)
        admin: './src/admin.js',        // Файл JS для админской части (admin.js)
        register: './src/register.js',  // Файл JS для страницы регистрации (register.js)
        auth: './src/auth.js',
    },
    output: {           //куда будет билдить
        filename: '[name][contenthash].js',
        assetModuleFilename: 'assets/[hash][ext][query]',   //создать папку для картинок
        clean: true                                  //очистка
    },
    plugins: [                                          //plugin html css
        new MiniCssExtractPlugin({
            filename: '[name].[contenthash].css'        //хэширование
        }),
        new HtmlWebpackPlugin({
            template: './src/index.html',
            chunks: ['main'],
            filename: 'index.html',             //путь до файла html
        }),
        new HtmlWebpackPlugin({
            template: './src/admin.html',             //путь до файла html
            chunks: ['admin'],                          // Указываем, какие точки входа использовать для этой страницы (только main.js)
            filename: 'admin.html', // Указываем имя файла для второй страницы (может быть любым)
        }),
        new HtmlWebpackPlugin({
            template: './src/auth.html',
            chunks: ['auth'],
            filename: 'auth.html', // Указываем имя файла для второй страницы (может быть любым)
        }),
        new HtmlWebpackPlugin({
            template: './src/register.html',
            chunks: ['register'],
            filename: 'register.html', // Указываем имя файла для второй страницы (может быть любым)
        }),
    ],
    module: {
        rules: [                                    //здесь установаливает loader
            {
                test: /\.html$/i,                       //Для html
                loader: 'html-loader'
            },
            {
                test: /\.(sa|sc|c)ss$/,                //для cscc sass css - /\.css$/,
                use: [
                    (mode === 'development') ? 'style-loader' : MiniCssExtractPlugin.loader,
                    'css-loader',
                    {
                        loader: 'postcss-loader',
                        options: {
                            postcssOptions: {
                                plugins: [
                                    [
                                        "postcss-preset-env",
                                        {
                                            //options
                                        }
                                    ]
                                ]
                            }
                        }
                    },
                    'sass-loader'
                ],
            },
            {
                test: /\.(png|svg|jpg|jpeg|gif)$/i,         //Для картинок
                type: 'asset/resource',

                generator: {
                    filename: 'assets/[hash][ext][query]', // Путь, куда будут скопированы файлы изображений
                },
            },
            {
                test: /\.(woff|woff2|eot|ttf|otf)$/i,         //Для картинок
                type: 'asset/resource',
                generator: {
                    filename: 'assets/[hash][ext][query]', // Путь, куда будут скопированы файлы шрифтов
                },
            },
            {
                // test: /\.js$/, // Обрабатывать только JS файлы
                // exclude: /node_modules/,
                // use: [
                //     {
                //         loader: 'babel-loader', // Если используете Babel для транспиляции
                //     },
                //     {
                //         loader: 'html-loader', // Обработка путей к изображениям внутри JS
                //     },
                // ],
            },


        ]
    },


}

