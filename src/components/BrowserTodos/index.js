import './index.css'

const BrowserTodos = props => {
  const {browserDetails, deleteUser} = props
  const {id, timeAccessed, logoUrl, title, domainUrl} = browserDetails

  const deleteUrl = () => {
    deleteUser(id)
  }

  return (
    <li className="liCon">
      <div className="kon">
        <p className="time">{timeAccessed}</p>
        <div className="kon1">
          <img src={logoUrl} alt="domain logo" className="immg" />
          <p className="title">{title}</p>
          <p className="domain">{domainUrl}</p>
        </div>

        <div className="kon2">
          <button
            type="button"
            className="but"
            onClick={deleteUrl}
            data-testid="delete"
          >
            <img
              src="https://assets.ccbp.in/frontend/react-js/delete-img.png"
              alt="delete"
              className="ii"
            />
          </button>
        </div>
      </div>
    </li>
  )
}

export default BrowserTodos
