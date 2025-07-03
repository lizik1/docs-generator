import globals from "globals";
import tseslint from "typescript-eslint";
import {parser} from "typescript-eslint";
import sortImports from "eslint-plugin-simple-import-sort"
import unusedImports from "eslint-plugin-unused-imports";
import prettier from "eslint-config-prettier";
import prettierPlugin from "eslint-plugin-prettier";

export default [
    {
        files: ["**/*.{js,ts}"],
        ignores: ["dist/**", "node_modules/**"],
        languageOptions: {
            parser: parser,
            sourceType: "module",
            ecmaVersion: "latest",
            globals: {
                ...globals.browser,
                ...globals.node,
            },
        },
        plugins: {
            "@typescript-eslint": tseslint,
            "simple-import-sort": sortImports,
            "unused-imports": unusedImports,
            "prettier": prettierPlugin,
        },
        rules: {
            "prettier/prettier": "error",
            "no-unused-expressions": "off",
            "simple-import-sort/imports": "error",
            "simple-import-sort/exports": "error",
            "semi": ["error", "always"],
            "quotes": ["error", "double"],
            "eqeqeq": ["error", "always"],
            "consistent-return": "error",
            "arrow-body-style": ["error", "as-needed"],
            "no-param-reassign": ["error", {"props": true}],
            "unused-imports/no-unused-imports": "error",
            "unused-imports/no-unused-vars": ["warn", {
                "vars": "all",
                "args": "after-used",
                "ignoreRestSiblings": false,
                "argsIgnorePattern": "_",
                "varsIgnorePattern": "_",
            }],
            ...prettier.rules
        },
    },
]

