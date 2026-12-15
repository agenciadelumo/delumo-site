import site from '@/data/site'

// Barra superior com os 3 itens do template (endereço, telefone e e-mail).
// Horário e Portal do Cliente ficam no offcanvas, no menu mobile e no rodapé,
// para a barra não invadir a foto do hero (texto branco ilegível em fotos claras).
const HeaderTopOne = () => {
   return (
      <div className="tg-header__top">
         <div className="container custom-container">
            <div className="row align-items-center">
               <div className="col-lg-12">
                  <div className="tg-header__top-menu">
                     <ul className="list-wrap">
                        <li>
                           <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <path d="M15 7.54545C15 12.6364 8.5 17 8.5 17C8.5 17 2 12.6364 2 7.54545C2 5.80949 2.68482 4.14463 3.90381 2.91712C5.12279 1.68961 6.77609 1 8.5 1C10.2239 1 11.8772 1.68961 13.0962 2.91712C14.3152 4.14463 15 5.80949 15 7.54545Z" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                              <path d="M8.5 9.72727C9.69662 9.72727 10.6667 8.75044 10.6667 7.54545C10.6667 6.34047 9.69662 5.36364 8.5 5.36364C7.30338 5.36364 6.33333 6.34047 6.33333 7.54545C6.33333 8.75044 7.30338 9.72727 8.5 9.72727Z" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
                           </svg>
                           <a href={site.address.mapsUrl} target="_blank" rel="noopener noreferrer">{site.address.full}</a>
                        </li>
                        <li>
                           <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <path d="M15.9718 12.4817V14.5893C15.9726 14.7849 15.9325 14.9786 15.8542 15.1578C15.7758 15.3371 15.6608 15.498 15.5167 15.6303C15.3725 15.7626 15.2023 15.8633 15.0169 15.9259C14.8316 15.9886 14.6352 16.0119 14.4403 15.9943C12.2786 15.7594 10.202 15.0207 8.37757 13.8376C6.68016 12.7589 5.24105 11.3198 4.16244 9.62243C2.97517 7.78969 2.2363 5.70306 2.0057 3.53156C1.98815 3.33729 2.01123 3.1415 2.0735 2.95664C2.13576 2.77178 2.23583 2.60191 2.36734 2.45785C2.49885 2.31378 2.65891 2.19868 2.83734 2.11986C3.01577 2.04105 3.20866 2.00025 3.40372 2.00007H5.51128C5.85222 1.99671 6.18275 2.11744 6.44126 2.33976C6.69976 2.56208 6.86861 2.87081 6.91633 3.20841C7.00528 3.88287 7.17025 4.54511 7.40809 5.18249C7.50261 5.43394 7.52307 5.70721 7.46704 5.96993C7.41101 6.23265 7.28084 6.4738 7.09196 6.66481L6.19976 7.55701C7.19983 9.31581 8.65609 10.7721 10.4149 11.7721L11.3071 10.8799C11.4981 10.6911 11.7392 10.5609 12.002 10.5049C12.2647 10.4488 12.538 10.4693 12.7894 10.5638C13.4268 10.8016 14.089 10.9666 14.7635 11.0556C15.1048 11.1037 15.4164 11.2756 15.6392 11.5386C15.862 11.8015 15.9804 12.1372 15.9718 12.4817Z" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                           </svg>
                           <a href={site.phoneHref}>{site.phone}</a>
                        </li>
                        <li>
                           <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <path d="M17 4.5C17 3.675 16.28 3 15.4 3H2.6C1.72 3 1 3.675 1 4.5M17 4.5V13.5C17 14.325 16.28 15 15.4 15H2.6C1.72 15 1 14.325 1 13.5V4.5M17 4.5L9 9.75007L1 4.5" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" strokeLinejoin="round" />
                           </svg>
                           <a href={site.emailHref}>{site.email}</a>
                        </li>
                     </ul>
                  </div>
               </div>
            </div>
         </div>
      </div>
   )
}

export default HeaderTopOne
