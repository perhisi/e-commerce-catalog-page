'use client';

import Link from "next/link";
import { useState, useEffect } from "react";
import data from "./data/data.json";

const STORAGE_KEY = 'ecommerce-filters';

export default function Home() {
  const { categories, subCategories, brands, products } = data;
  const [openCategory, setOpenCategory] = useState(false);
  const [openSubCategory, setOpenSubCategory] = useState(false);
  const [openBrand, setOpenBrand] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedSubCategory, setSelectedSubCategory] = useState<string | null>(null);
  const [selectedBrand, setSelectedBrand] = useState<string | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const { category, subCategory, brand } = JSON.parse(saved);
      setSelectedCategory(category);
      setSelectedSubCategory(subCategory);
      setSelectedBrand(brand);
    }
  }, []);

  useEffect(() => {
    if (selectedCategory || selectedSubCategory || selectedBrand) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        category: selectedCategory,
        subCategory: selectedSubCategory,
        brand: selectedBrand,
      }));
    }
  }, [selectedCategory, selectedSubCategory, selectedBrand]);

  const resetFilters = () => {
    setSelectedCategory(null);
    setSelectedSubCategory(null);
    setSelectedBrand(null);
    localStorage.removeItem(STORAGE_KEY);
  };

  const getProductDetails = (product: typeof products[0]) => {
    const brand = brands.find(b => b.id === product.brandId);
    const subCategory = subCategories.find(s => s.id === brand?.subCategoryId);
    const category = categories.find(c => c.id === subCategory?.categoryId);
    return { brand, subCategory, category };
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <section className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-20">
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            E-Commerce Catalog
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto">
            Product List
          </p>
          <section>
            <nav className="flex flex-wrap gap-2 justify-center items-center mb-3 sm:mb-0" aria-label="breadcrumb">
              <ol className="flex flex-wrap items-center gap-2">
                <li>
                  <div className="flex items-center">
                    <button 
                      onClick={() => {
                        setOpenCategory(!openCategory);
                        setOpenSubCategory(false);
                        setOpenBrand(false);
                      }}
                      className="inline-flex items-center text-heading bg-neutral-primary box-border border border-transparent hover:bg-neutral-secondary-medium focus:ring-4 focus:ring-neutral-tertiary font-medium leading-5 rounded-base text-sm px-3 py-2 focus:outline-none"
                    >
                      {selectedCategory || "Main Category"}
                      <svg className="w-3.5 h-3.5 ms-1.5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m19 9-7 7-7-7" /></svg>
                    </button>
                    <div id="dropdown-project" className={`${openCategory ? "block" : "hidden"} z-10 bg-neutral-primary-medium border border-default-medium rounded-base shadow-lg w-44`}>
                      <ul className="p-2 text-sm text-body font-medium" aria-labelledby="dropdownDefault">
                        <li>
                          <button 
                            onClick={() => { setSelectedCategory('Electronics'); setSelectedSubCategory(null); setSelectedBrand(null); setOpenCategory(false); }}
                            className="inline-flex items-center w-full p-2 hover:bg-neutral-tertiary-medium hover:text-heading rounded-md"
                          >
                            Electronics
                          </button>
                        </li>
                        <li>
                          <button 
                            onClick={() => { setSelectedCategory('Apparel'); setSelectedSubCategory(null); setSelectedBrand(null); setOpenCategory(false); }}
                            className="inline-flex items-center w-full p-2 hover:bg-neutral-tertiary-medium hover:text-heading rounded-md"
                          >
                            Apparel
                          </button>
                        </li>
                      </ul>
                    </div>
                  </div>
                </li>
                <span className="hidden sm:inline mx-2 text-gray-400">/</span>
                <li aria-current="page">
                  <div className="flex items-center">
                    <button 
                      onClick={() => {
                        setOpenSubCategory(!openSubCategory);
                        setOpenCategory(false);
                        setOpenBrand(false);
                      }}
                      className="inline-flex items-center text-heading bg-neutral-primary box-border border border-transparent hover:bg-neutral-secondary-medium focus:ring-4 focus:ring-neutral-tertiary font-medium leading-5 rounded-base text-sm px-3 py-2 focus:outline-none"
                    >
                      {selectedSubCategory || "Sub Category"}
                      <svg className="w-3.5 h-3.5 ms-1.5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m19 9-7 7-7-7" /></svg>
                    </button>
                    <div id="dropdown-database" className={`${openSubCategory ? "block" : "hidden"} z-10 bg-neutral-primary-medium border border-default-medium rounded-base shadow-lg w-44`}>
                      <ul className="p-2 text-sm text-body font-medium" aria-labelledby="dropdownDefault">
                        {subCategories
                          .filter(sc => selectedCategory === 'Electronics' ? sc.categoryId === 'C1' : selectedCategory === 'Apparel' ? sc.categoryId === 'C2' : true)
                          .map(sc => (
                          <li key={sc.id}>
                            <button 
                                onClick={() => {
                                  setSelectedSubCategory(sc.name);
                                  setSelectedBrand(null);
                                  setOpenSubCategory(false);
                                }}
                              className="inline-flex items-center w-full p-2 hover:bg-neutral-tertiary-medium hover:text-heading rounded-md"
                            >
                              {sc.name}
                            </button>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </li>
                <span className="hidden sm:inline mx-2 text-gray-400">/</span>
                <li aria-current="page">
                  <div className="flex items-center">
                    <button 
                      onClick={() => {
                        setOpenBrand(!openBrand);
                        setOpenCategory(false);
                        setOpenSubCategory(false);
                      }}
                      className="inline-flex items-center text-heading bg-neutral-primary box-border border border-transparent hover:bg-neutral-secondary-medium focus:ring-4 focus:ring-neutral-tertiary font-medium leading-5 rounded-base text-sm px-3 py-2 focus:outline-none"
                    >
                      {selectedBrand || "Brand"}
                      <svg className="w-3.5 h-3.5 ms-1.5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m19 9-7 7-7-7" /></svg>
                    </button>
                    <div id="dropdown-brand" className={`${openBrand ? "block" : "hidden"} z-10 bg-neutral-primary-medium border border-default-medium rounded-base shadow-lg w-44`}>
                      <ul className="p-2 text-sm text-body font-medium" aria-labelledby="dropdownDefault">
                        {brands
                          .filter(b => {
                            if (!selectedSubCategory) return false;
                            const subCat = subCategories.find(sc => sc.name === selectedSubCategory);
                            return subCat ? b.subCategoryId === subCat.id : false;
                          })
                          .map(b => (
                          <li key={b.id}>
                            <button 
                                onClick={() => {
                                  setSelectedBrand(b.name);
                                  setOpenBrand(false);
                                }}
                              className="inline-flex items-center w-full p-2 hover:bg-neutral-tertiary-medium hover:text-heading rounded-md"
                            >
                              {b.name}
                            </button>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </li>
              </ol>
          {(selectedCategory || selectedSubCategory || selectedBrand) && (
            <button
              onClick={resetFilters}
              className="mt-4 bg-white text-blue-600 px-4 py-2 rounded-md font-medium hover:bg-gray-100 transition-colors"
            >
              Reset Filters
            </button>
          )}
            </nav>
          </section>


          <section>
            <div className="hidden md:block bg-white shadow overflow-hidden sm:rounded-md mb-6">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Category
                    </th>
                    <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Sub Category
                    </th>
                    <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Brand
                    </th>
                    <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Product
                    </th>
                    <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Price
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {products
                    .filter(product => {
                      const { brand, subCategory, category } = getProductDetails(product);
                      if (selectedCategory && category?.name !== selectedCategory) return false;
                      if (selectedSubCategory && subCategory?.name !== selectedSubCategory) return false;
                      if (selectedBrand && brand?.name !== selectedBrand) return false;
                      return true;
                    })
                    .map((product) => {
                    const { brand, subCategory, category } = getProductDetails(product);
                    return (
                    <tr key={product.id}>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                        {category?.name || '-'}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {subCategory?.name || '-'}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {brand?.name || '-'}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {product.name}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {product.price.toLocaleString('id-ID', { style: 'currency', currency: 'IDR' })}
                      </td>
                    </tr>
                  )})}
                </tbody>
              </table>
            </div>

            <div className="md:hidden grid gap-4 p-4">
              {products
                .filter(product => {
                  const { brand, subCategory, category } = getProductDetails(product);
                  if (selectedCategory && category?.name !== selectedCategory) return false;
                  if (selectedSubCategory && subCategory?.name !== selectedSubCategory) return false;
                  if (selectedBrand && brand?.name !== selectedBrand) return false;
                  return true;
                })
                .map((product) => {
                  const { brand, subCategory, category } = getProductDetails(product);
                  return (
                    <div key={product.id} className="bg-white rounded-lg shadow p-4">
                      <div className="font-medium text-gray-900">{product.name}</div>
                      <div className="text-sm text-gray-500 mt-1">{category?.name} / {subCategory?.name} / {brand?.name}</div>
                      <div className="text-blue-600 font-medium mt-2">{product.price.toLocaleString('id-ID', { style: 'currency', currency: 'IDR' })}</div>
                    </div>
                  );
                })}
            </div>
          </section>
        </div>
      </section>
    </div>
  );
}
