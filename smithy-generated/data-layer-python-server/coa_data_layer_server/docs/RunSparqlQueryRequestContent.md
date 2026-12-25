# RunSparqlQueryRequestContent


## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**sparql** | **str** | The SPARQL query (at most 20,000 characters). | 

## Example

```python
from coa_data_layer_server.models.run_sparql_query_request_content import RunSparqlQueryRequestContent

# TODO update the JSON string below
json = "{}"
# create an instance of RunSparqlQueryRequestContent from a JSON string
run_sparql_query_request_content_instance = RunSparqlQueryRequestContent.from_json(json)
# print the JSON string representation of the object
print(RunSparqlQueryRequestContent.to_json())

# convert the object into a dict
run_sparql_query_request_content_dict = run_sparql_query_request_content_instance.to_dict()
# create an instance of RunSparqlQueryRequestContent from a dict
run_sparql_query_request_content_from_dict = RunSparqlQueryRequestContent.from_dict(run_sparql_query_request_content_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


