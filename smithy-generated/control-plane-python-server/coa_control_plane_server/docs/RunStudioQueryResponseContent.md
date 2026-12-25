# RunStudioQueryResponseContent


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**language** | [**StudioQueryLanguage**](StudioQueryLanguage.md) |  | 
**target** | [**StudioQueryTarget**](StudioQueryTarget.md) |  | 
**revision** | **float** | The draft revision the query read. | 
**form** | **str** | &#x60;SELECT&#x60;, &#x60;ASK&#x60;, &#x60;CONSTRUCT&#x60; or &#x60;DESCRIBE&#x60; for SPARQL; &#x60;MATCH&#x60; for Cypher. | 
**columns** | **List[str]** | Column names; &#x60;result&#x60; for &#x60;ASK&#x60;. | 
**rows** | **List[List[StudioQueryCell]]** | At most 1,000 rows. | 
**row_count** | **float** | Rows returned. | 
**truncated** | **bool** | True when the query had more rows than were returned. | 
**elapsed_ms** | **float** | Time the server spent, in milliseconds. | 

## Example

```python
from coa_control_plane_server.models.run_studio_query_response_content import RunStudioQueryResponseContent

# TODO update the JSON string below
json = "{}"
# create an instance of RunStudioQueryResponseContent from a JSON string
run_studio_query_response_content_instance = RunStudioQueryResponseContent.from_json(json)
# print the JSON string representation of the object
print(RunStudioQueryResponseContent.to_json())

# convert the object into a dict
run_studio_query_response_content_dict = run_studio_query_response_content_instance.to_dict()
# create an instance of RunStudioQueryResponseContent from a dict
run_studio_query_response_content_from_dict = RunStudioQueryResponseContent.from_dict(run_studio_query_response_content_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


