import React, { useEffect, useState } from 'react'
import NewsItem from './NewsItem'
import Spinner from './Spinner';
import PropTypes from 'prop-types'
import InfiniteScroll from "react-infinite-scroll-component";


const News = (props) => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalResults, setTotalResults] = useState(0);

   const updateNews = async() => {
    props.setProgress(10);
    let url = `https://newsapi.org/v2/top-headlines?country=us&category=${props.category}&apiKey=8c3790180f2b4038971c6632a25afc16&page=${page}&pageSize=${props.pageSize}`;
    setLoading(true);
    let data = await fetch(url);
    props.setProgress(50);
    let parsedData = await data.json();
    setArticles(parsedData.articles)
    setTotalResults(parsedData.totalResults)
    setLoading(false);
    props.setProgress(100);
  }


useEffect(()=>{
  updateNews();
},[])


  /*
  handlePrevClick = async () => {
    let url = `https://newsapi.org/v2/top-headlines?country=us&category=${props.category}&apiKey=8c3790180f2b4038971c6632a25afc16&page=${page - 1}&pageSize=${props.pageSize}`;
    this.setState({ loading: true });
    let data = await fetch(url);
    let parsedData = await data.json();
    this.setState({
      page:  page - 1,
      
      
      : parsedData.articles,
      loading: false
    })


    this.setState({
      page:  page - 1,
      });
      this.undateNews();

  }
      */

  /* handleNextClick = async () => {
    if ( page + 1 > Math.ceil( totalResults / props.pageSize)) {

    }
    else {
      let url = `https://newsapi.org/v2/top-headlines?country=us&category=${props.category}&apiKey=8c3790180f2b4038971c6632a25afc16&page=${ page + 1}&pageSize=${props.pageSize}`;
      this.setState({ loading: true });
      let data = await fetch(url);
      let parsedData = await data.json();
      this.setState({
        page:  page + 1,
        articles: parsedData.articles,
        loading: false
      })
    }


    this.setState({
      page: page + 1,
      });
      undateNews();

  } */


  const fetchMoreData = async() => {
    let url = `https://newsapi.org/v2/top-headlines?country=us&category=${props.category}&apiKey=8c3790180f2b4038971c6632a25afc16&page=${page+1}&pageSize=${props.pageSize}`;
    setPage(page+1);
    let data = await fetch(url);
    let parsedData = await data.json();
    setArticles(articles.concat(parsedData.articles));
    setTotalResults(parsedData.totalResults);
  };




    return (
      <>
        <h2 className='text-center' style={{ marginTop:"90px"}}>News-Monkey - Top handlines</h2>
        {loading && <Spinner />}
        <InfiniteScroll
          dataLength={articles.length}
          next={fetchMoreData}
          hasMore={articles.length !== totalResults}
          loader={<Spinner/>}
        >
        <div className='container'>
        <div className='row'>
          {articles.map((element) => {
            return <div className='col-md-4' key={element.url}>
              <NewsItem title={element.title ? element.title.slice(0, 45) : ""} description={element.description ? element.description.slice(0, 88) : ""} imageUrl={element.urlToImage} newsUrl={element.url} author={element.author} date={element.publishedAt} source={element.source.name} />
            </div>
          })}
        </div>
        </div>
        </InfiniteScroll>
        
      </>

    )
}

News.defaultProps = {
  category: "gernal",
  pageSize: 10
}

News.propTypes = {
  category: PropTypes.string,
  pageSize: PropTypes.number
}

export default News



// nextbutton
{/* <div className='container d-flex justify-content-between'>
          <button disabled={page <= 1} type="button" onClick={handlePrevClick} className="btn btn-dark">&larr; Pervious</button>
          <button disabled={page + 1 > Math.ceil(totalResults / props.pageSize)} type="button" onClick={handleNextClick} className="btn btn-dark">Next &rarr;</button>
        </div> */}
