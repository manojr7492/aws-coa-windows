# SearchStudioTermsResponseContent


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**revision** | **float** | Revision searched. | 
**terms** | [**List[StudioTermHit]**](StudioTermHit.md) | Hits, best first. | 

## Example

```python
from coa_control_plane_server.models.search_studio_terms_response_content import SearchStudioTermsResponseContent

# TODO update the JSON string below
json = "{}"
# create an instance of SearchStudioTermsResponseContent from a JSON string
search_studio_terms_response_content_instance = SearchStudioTermsResponseContent.from_json(json)
# print the JSON string representation of the object
print(SearchStudioTermsResponseContent.to_json())

# convert the object into a dict
search_studio_terms_response_content_dict = search_studio_terms_response_content_instance.to_dict()
# create an instance of SearchStudioTermsResponseContent from a dict
search_studio_terms_response_content_from_dict = SearchStudioTermsResponseContent.from_dict(search_studio_terms_response_content_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


